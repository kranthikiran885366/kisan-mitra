const express = require("express");
const Consultation = require("../models/Consultation");
const auth = require("../middleware/auth");

const router = express.Router();

// Get consultations with filtering
router.get("/", auth, async (req, res) => {
  try {
    const { farmerId, expertId, type, status, analytics } = req.query;
    
    const query = {};
    
    if (farmerId) query.farmer = farmerId;
    if (expertId) query.expert = expertId;
    if (type) query.type = type;
    if (status) query.status = status;

    const consultations = await Consultation.find(query)
      .populate("farmer", "name mobile email village district state")
      .populate("expert", "name mobile email specialization qualification")
      .sort({ createdAt: -1 })
      .lean();

    let responseData = { consultations };

    if (analytics === "true") {
      const total = await Consultation.countDocuments(query);
      const statusCounts = await Consultation.aggregate([
        { $match: query },
        { $group: { _id: "$status", count: { $sum: 1 } } }
      ]);
      
      responseData.analytics = {
        total,
        statusBreakdown: statusCounts.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {})
      };
    }

    res.json({
      success: true,
      data: responseData
    });
  } catch (error) {
    console.error("Error fetching consultations:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching consultations",
      error: error.message
    });
  }
});

// Get single consultation by ID
router.get("/:id", auth, async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.id)
      .populate("farmer", "name mobile email village district state")
      .populate("expert", "name mobile email specialization qualification")
      .lean();

    if (!consultation) {
      return res.status(404).json({
        success: false,
        message: "Consultation not found"
      });
    }

    res.json({
      success: true,
      data: consultation
    });
  } catch (error) {
    console.error("Error fetching consultation:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching consultation",
      error: error.message
    });
  }
});

// Create new consultation
router.post("/", auth, async (req, res) => {
  try {
    const consultationData = {
      ...req.body,
      farmer: req.userId
    };

    const consultation = new Consultation(consultationData);
    await consultation.save();

    const populatedConsultation = await Consultation.findById(consultation._id)
      .populate("farmer", "name mobile email village district state")
      .lean();

    res.status(201).json({
      success: true,
      message: "Consultation created successfully",
      data: populatedConsultation
    });
  } catch (error) {
    console.error("Error creating consultation:", error);
    res.status(500).json({
      success: false,
      message: "Error creating consultation",
      error: error.message
    });
  }
});

// Update consultation
router.put("/:id", auth, async (req, res) => {
  try {
    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate("farmer", "name mobile email village district state")
      .populate("expert", "name mobile email specialization qualification")
      .lean();

    if (!consultation) {
      return res.status(404).json({
        success: false,
        message: "Consultation not found"
      });
    }

    res.json({
      success: true,
      message: "Consultation updated successfully",
      data: consultation
    });
  } catch (error) {
    console.error("Error updating consultation:", error);
    res.status(500).json({
      success: false,
      message: "Error updating consultation",
      error: error.message
    });
  }
});

// Get consultation messages
router.get("/:id/messages", auth, async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.id)
      .select("messages")
      .lean();

    if (!consultation) {
      return res.status(404).json({
        success: false,
        message: "Consultation not found"
      });
    }

    res.json({
      success: true,
      data: consultation.messages || []
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching messages",
      error: error.message
    });
  }
});

// Add message to consultation
router.post("/:id/messages", auth, async (req, res) => {
  try {
    const { message, role } = req.body;

    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          messages: {
            sender: req.userId,
            role: role || "farmer",
            message,
            timestamp: new Date()
          }
        }
      },
      { new: true }
    )
      .select("messages")
      .lean();

    if (!consultation) {
      return res.status(404).json({
        success: false,
        message: "Consultation not found"
      });
    }

    res.json({
      success: true,
      message: "Message added successfully",
      data: consultation.messages
    });
  } catch (error) {
    console.error("Error adding message:", error);
    res.status(500).json({
      success: false,
      message: "Error adding message",
      error: error.message
    });
  }
});

// Get consultation recommendations
router.get("/:id/recommendations", auth, async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.id)
      .select("recommendations")
      .lean();

    if (!consultation) {
      return res.status(404).json({
        success: false,
        message: "Consultation not found"
      });
    }

    res.json({
      success: true,
      data: consultation.recommendations || []
    });
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching recommendations",
      error: error.message
    });
  }
});

module.exports = router;
