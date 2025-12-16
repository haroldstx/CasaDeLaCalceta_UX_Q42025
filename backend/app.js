var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var productsRouter = require("./routes/products");
var categoryRoutes = require("./routes/category");
var subcategoryRoutes = require("./routes/subcategory");
var saleRoutes = require("./routes/sale");
var saleDetailRoutes = require("./routes/sale_detail");
var cartRoutes = require("./routes/cart");
var cartDetailRoutes = require("./routes/cart_detail");
var inventario_transaccionRouter = require("./routes/inventario_transaccion");
var facturaRoutes = require("./routes/factura");
var alertastockRoutes = require("./routes/alerta_stock");

var swaggerJsDocs = require("swagger-jsdoc");
var swaggerUI = require("swagger-ui-express");

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/api/users", usersRouter);
app.use("/api/products", productsRouter);
app.use("/productos", require("./routes/products"));
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subcategoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/cart-details", cartDetailRoutes);
app.use("/api/sale", saleRoutes);
app.use("/api/sale-details", saleDetailRoutes);
app.use("/api/inventario-transaccion", inventario_transaccionRouter);
app.use("/api/factura", facturaRoutes);
app.use("/api/alerta-stock", alertastockRoutes);

//config para swagger
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.3",
    info: {
      title: "API Casa de La Calceta ",
      version: "1.0.0",
      description: "API para una tienda en línea",
    },
    servers: [
      {
        url: "http://localhost:3002",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerDocs = swaggerJsDocs(swaggerOptions);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
