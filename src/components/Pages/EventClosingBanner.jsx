import React from "react";
import { Box, Container, Typography, Paper, Divider } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import { motion } from "framer-motion";
import Logosrc from "../../assets/images/logo-wapizima.webp";
const WapizimaClosing2026 = ({ logoSrc = "/assets/logo-wapizima.png" }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 10 },
        px: 2,
        // Fondo cálido rosado/crema igual al de tu vista
        background:
          "radial-gradient(circle at 15% 20%, #fde6f0 0%, #fff6f9 45%, #fdf8f2 100%)",
      }}
    >
      {/* Detalles decorativos flotantes (copos / destellos dorados) */}
      <AcUnitIcon
        sx={{
          position: "absolute",
          top: { xs: 24, md: 60 },
          right: { xs: 24, md: 120 },
          fontSize: { xs: 28, md: 36 },
          color: "#d9b98e",
          opacity: 0.45,
          transform: "rotate(15deg)",
        }}
      />
      <AcUnitIcon
        sx={{
          position: "absolute",
          bottom: { xs: 30, md: 80 },
          left: { xs: 24, md: 110 },
          fontSize: { xs: 24, md: 32 },
          color: "#e598b5",
          opacity: 0.4,
          transform: "rotate(-15deg)",
        }}
      />

      <Container maxWidth='lg'>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Logo superior de Wapizima */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: { xs: 3, md: 4 },
            }}
          >
            <Box
              component='img'
              src={Logosrc}
              alt='Wapizima'
              sx={{
                height: { xs: 56, sm: 72 },
                width: "auto",
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Tarjeta principal con acento superior magenta y marco dorado sutil */}
          <Paper
            elevation={0}
            sx={{
              position: "relative",
              borderRadius: 2,
              px: { xs: 3, sm: 6, md: 8 },
              py: { xs: 5, sm: 7 },
              textAlign: "center",
              background: "linear-gradient(180deg, #ffffff 0%, #fff9fb 100%)",
              border: "1.5px solid rgba(217, 185, 142, 0.55)",
              boxShadow: "0 20px 50px rgba(226, 26, 128, 0.08)",
              overflow: "hidden",
              // Barra superior en el magenta característico de Wapizima
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "6px",
                background:
                  "linear-gradient(90deg, #f362a6 0%, #e21a80 50%, #f362a6 100%)",
              },
            }}
          >
            {/* Destello superior */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: "#fde8f2",
                color: "#e21a80",
                mb: 2.5,
                border: "1px solid rgba(226, 26, 128, 0.15)",
              }}
            >
              <AutoAwesomeIcon fontSize='small' />
            </Box>

            {/* Mensaje principal */}
            <Typography
              variant='h3'
              component='h1'
              sx={{
                fontWeight: 700,
                color: "#8f1652",
                fontSize: { xs: "1.75rem", sm: "2.35rem", md: "2.65rem" },
                lineHeight: 1.25,
                letterSpacing: "-0.01em",
                mb: 2.5,
              }}
            >
              Gracias por acompañarnos durante el 2026
            </Typography>

            {/* Divisor ornamental dorado */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1.5,
                my: 3,
              }}
            >
              <Divider
                sx={{
                  width: { xs: 50, sm: 80 },
                  borderColor: "#d9b98e",
                  borderBottomWidth: 1.5,
                }}
              />
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  transform: "rotate(45deg)",
                  backgroundColor: "#d9b98e",
                }}
              />
              <Divider
                sx={{
                  width: { xs: 50, sm: 80 },
                  borderColor: "#d9b98e",
                  borderBottomWidth: 1.5,
                }}
              />
            </Box>

            {/* Mensaje secundario */}
            <Typography
              variant='h6'
              component='p'
              sx={{
                color: "#6d3b53",
                fontWeight: 400,
                fontSize: { xs: "1.05rem", sm: "1.3rem" },
                lineHeight: 1.5,
              }}
            >
              Esperamos verte pronto en los eventos de{" "}
              <Box
                component='span'
                sx={{
                  fontWeight: 700,
                  color: "#e21a80",
                }}
              >
                2027
              </Box>
            </Typography>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default WapizimaClosing2026;
