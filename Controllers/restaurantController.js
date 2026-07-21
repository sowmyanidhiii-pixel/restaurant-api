const Restaurants = require("./../Models/RestaurantModel");

exports.getAllRestaurants = async (req, res) => {
  try {
    const resData = await Restaurants.find();
    res.status(200).json({
      status: "Success",
      timeOfHit: req.requestTimeOfHit,
      message: "Welcome to the Restaurant API",
      length: resData.length,
      data: resData,
    });
  } catch (err) {
    res.status(500).json({
      status: "Failed",
      timeOfHit: req.requestTimeOfHit,
      message: "Internal server error",
      val: err,
    });
  }
};

exports.getRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurants.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({
        status: "failed",
        timeOfHit: req.requestTimeOfHit,
        message: "Restaurant not found",
      });
    }
    res.status(200).json({
      status: "success",
      timeOfHit: req.requestTimeOfHit,
      data: restaurant,
    });
  } catch (err) {
    res.status(500).json({
      status: "Failed",
      timeOfHit: req.requestTimeOfHit,
      message: "Internal server error",
      val: err,
    });
  }
};

exports.createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurants.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Restaurant created successfully",
      timeOfHit: req.requestTimeOfHit,
      data: restaurant,
    });
  } catch (err) {
    res.status(500).json({
      status: "Failed",
      timeOfHit: req.requestTimeOfHit,
      message: "Internal server error",
      val: err,
    });
  }
};

exports.updateRestaurant = async (req, res) => {
  try {
    const updateRes = await Restaurants.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!updateRes) {
      return res.status(404).json({
        status: "failed",
        timeOfHit: req.requestTimeOfHit,
        message: "Restaurant not found",
      });
    }
    res.status(200).json({
      status: "success",
      timeOfHit: req.requestTimeOfHit,
      message: "Restaurant updated successfully",
      data: updateRes,
    });
  } catch (err) {
    res.status(500).json({
      status: "Failed",
      timeOfHit: req.requestTimeOfHit,
      message: "Internal server error",
      val: err,
    });
  }
};

exports.deleteRestaurant = async (req, res) => {
  try {
    const deleteres = await Restaurants.findByIdAndDelete(req.params.id);
    if (!deleteres) {
      return res.status(404).json({
        status: "failed",
        timeOfHit: req.requestTimeOfHit,
        message: "Restaurant not found",
      });
    }
    res.status(204).json({
      status: "success",
      timeOfHit: req.requestTimeOfHit,
      message: "Restaurant updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      status: "Failed",
      timeOfHit: req.requestTimeOfHit,
      message: "Internal server error",
      val: err,
    });
  }
};