const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack);
  res.status(404).json({
    meta: {
      success: false,
      message: "API endpoint not found",
    },
  });
};

export default errorMiddleware;