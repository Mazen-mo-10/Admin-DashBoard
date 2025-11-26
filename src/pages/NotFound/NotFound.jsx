import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  useTheme,
  LinearProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFound = ({ seconds = 10 }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [count, setCount] = useState(seconds);
  const intervalRef = useRef(null);

  const startTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          clearInterval(intervalRef.current);
          navigate("/"); // redirect to home
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleGoHome = () => {
    clearInterval(intervalRef.current);
    navigate("/");
  };

  const handleReset = () => {
    setCount(seconds);
    startTimer();
  };

  const progress = ((seconds - count) / seconds) * 100;

  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        p: 3,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          maxWidth: 1000,
          width: "100%",
          p: { xs: 3, sm: 5 },
          borderRadius: 3,
          bgcolor: "background.paper",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          alignItems="center"
          justifyContent="space-between"
        >
          {/* LEFT SIDE - Title + Info */}
          <Box sx={{ textAlign: { xs: "center", sm: "left" }, flex: 1 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: 72, sm: 120 },
                fontWeight: 900,
                letterSpacing: 2,
                lineHeight: 0.9,
                color: "primary.main",
              }}
            >
              404
            </Typography>

            <Typography variant="h5" sx={{ mt: 1, fontWeight: 700 }}>
              Page Not Found
            </Typography>

            <Typography variant="body1" sx={{ mt: 1, color: "text.secondary" }}>
              The page you're looking for doesn't exist or has been moved.
              <br />
              You will be redirected to the home page in{" "}
              <Box component="span" sx={{ fontWeight: 700 }}>
                {count}
              </Box>{" "}
              seconds.
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              sx={{ mt: 3, justifyContent: { xs: "center", sm: "flex-start" } }}
            >
              <Button variant="contained" onClick={handleGoHome}>
                Go Home
              </Button>
              <Button variant="outlined" onClick={handleReset}>
                Reset Timer ({seconds}s)
              </Button>
            </Stack>

            <Box sx={{ mt: 3 }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ height: 10, borderRadius: 2 }}
              />
            </Box>
          </Box>

          {/* RIGHT SIDE - Decorative Circle */}
          <Box
            sx={{
              width: { xs: "100%", sm: 300 },
              textAlign: "center",
              mt: { xs: 2, sm: 0 },
            }}
          >
            <Box
              sx={{
                width: 200,
                height: 200,
                mx: "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                border: `6px dashed ${theme.palette.primary.light}`,
              }}
            >
              <Typography variant="h4" sx={{ color: "primary.light" }}>
                Oops!
              </Typography>
            </Box>

            <Typography sx={{ mt: 2, color: "text.secondary" }}>
              Try going back to the home page or contact support if the issue
              continues.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default NotFound;
