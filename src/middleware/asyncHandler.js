function asyncHandler(fn, errorMessage = "Errore interno del server.") {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(() =>
      res.status(500).json({ error: errorMessage }),
    );
  };
}

module.exports = asyncHandler;
