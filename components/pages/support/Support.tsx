"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import PageHeader from "@/components/ui/navigation/PageHeader";
import { TextField, Button } from "@mui/material";

export default function Support() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (title !== "" && message !== "") {
      console.log("Title:", title);
      console.log("Message:", message);
      setTitle('');
      setMessage('');
    } else {
        console.log("Either Message Title or Subject or both are empty!");
    }
  };

  return (
    <Box sx={{ mx: "auto", p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ mb: 3 }}>
          <PageHeader title="Support" addBackButton={false} />
          <Box
            sx={{
              bgcolor: "#2FB8960D",
              borderRadius: 1,
              my: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
              p: 1,
            }}
          >
            <Typography>
              Any problems faced you on the dashboard or the problems will be
              solved by the company’s management
            </Typography>
          </Box>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Typography variant="h6">The Title</Typography>
          <TextField
            label="Problem Title"
            variant="outlined"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#2FB8960D",
              borderRadius: 4,
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          />
          <Typography variant="h6">The Subject</Typography>
          <TextField
            label="Problem Description"
            variant="outlined"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            multiline
            rows={7}
            fullWidth
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#2FB8960D",
              borderRadius: 4,
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
              sx={{
                color: "white",
                bgcolor: "#468585",
                width: 132,
                height: 56,
                fontSize: "24px",
                "&:hover": {
                  bgcolor: "rgb(44, 104, 103)",
                },
              }}
            >
              Send
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
