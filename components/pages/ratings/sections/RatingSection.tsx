"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Rating,
  Button,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
} from "@mui/material";

interface RatingSectionProps {
  initialRating?: number;
  onSave: (rating: number) => void;
}

export default function RatingSection({
  initialRating = 3.5,
  onSave,
}: RatingSectionProps) {
  const [rating, setRating] = useState(initialRating);

  return (
    <>
      <Box
        sx={{
          mt: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography variant="h6" component="h2">
            Rating
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 5, mb: 3 }}>
          <FormControl fullWidth sx={{ bgcolor: "#2FB8960D", borderRadius: 4 }}> 
            <Select
              id="rating-value-select"
              value={rating}
              label="Rating"
              onChange={(event) => {
              const newValue = event.target.value;
              if (newValue !== null) setRating(newValue as number);
              }}
              sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              }}
            >
              <MenuItem value={0}>0</MenuItem>
              <MenuItem value={0.5}>0.5</MenuItem>
              <MenuItem value={1}>1</MenuItem>
              <MenuItem value={1.5}>1.5</MenuItem>
              <MenuItem value={2}>2</MenuItem>
              <MenuItem value={2.5}>2.5</MenuItem>
              <MenuItem value={3}>3</MenuItem>
              <MenuItem value={3.5}>3.5</MenuItem>
              <MenuItem value={4}>4</MenuItem>
              <MenuItem value={4.5}>4.5</MenuItem>
              <MenuItem value={5}>5</MenuItem>
            </Select>
          </FormControl>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#2FB8960D",
              height: 56,
              width: 322,
              borderRadius: 4,
            }}
          >
            <Rating
              size="large"
              value={rating}
              precision={0.5}
              onChange={(_, newValue) => {
                if (newValue !== null) setRating(newValue);
              }}
              sx={{
                color: "#FFB800",
              }}
            />
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          size="large"
          onClick={() => onSave(rating)}
          sx={{
        color: "white",
        bgcolor: "#468585",
        "&:hover": {
          bgcolor: "rgb(44, 104, 103)",
        },
          }}
        >
          Save Rating
        </Button>
      </Box>
    </>
  );
}
