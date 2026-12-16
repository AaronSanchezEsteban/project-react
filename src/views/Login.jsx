import { useState } from "react";
import { Box, Button, TextField, Typography, InputAdornment, IconButton } from "@mui/material";
import { AccountCircle, Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import './Login.css';

function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", { usuario, password });
    alert(`Bienvenido, ${usuario}. Inicio de sesión exitoso.`);
  };

  return (
    <Box className="page-wrapper">
      <Box component="form" onSubmit={manejarEnvio} className="glass-card">

        <Box>
          <Typography variant="h4" className="title">
            Welcome
          </Typography>
          <Typography variant="body2" className="subtitle">
            Sign in to access your dashboard
          </Typography>
        </Box>

        <TextField label="Correo Electrónico o Username" variant="outlined" fullWidth required value={usuario} onChange={(e) => setUsuario(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <AccountCircle />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          variant="outlined"
          fullWidth
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Lock />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    style={{ color: "rgba(255, 255, 255, 0.5)" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />


        <Button type="submit" variant="contained" fullWidth className="submit-button">
          Iniciar Sesión
        </Button>

      </Box>
    </Box>
  );
}

export default Login;
