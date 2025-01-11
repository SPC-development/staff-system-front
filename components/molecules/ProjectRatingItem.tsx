"use client";

import { useState } from "react";
import {
  ListItem,
  Avatar,
  Typography,
  Box,
  Rating,
  Button,
} from "@mui/material";

import { ArrowForwardIos } from "@mui/icons-material";
import EditIcon from "@/public/Edit.svg";
import Image from "next/image";
import Link from "next/link";

export interface ProjectRating {
  id: string;
  title: string;
  role: string;
  name: string;
  tasks: number;
  rating: number;
  isRated: boolean;
}

interface ProjectRatingItemProps {
  readonly project: ProjectRating;
  readonly onRate: (id: string, rating: number) => void;
}

export default function ProjectRatingItem({
  project,
  onRate,
}: ProjectRatingItemProps) {
  const [rating, setRating] = useState(project.rating);

  return (
    <ListItem
      sx={{
        bgcolor: "#EEF0F6",
        borderRadius: "8px",
        mb: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
        p: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Avatar sx={{ width: 40, height: 40 }} />
        <Box>
          {/*
            FIX [Link Item]: I'M NOT SURE IF THIS IS THE RIGHT WAY TO GO TO `TaskView` PAGE,
            MAYBE IT'S WRONG, BUT THIS IS AN INITIAL IMPLEMENTATION
          */}
          <Link href={`/ratings/${project.id}`}> <Typography variant="subtitle2" color="text.primary"> 
            {project.role}
          </Typography> 
          </Link>
          <Typography variant="caption" color="text.secondary">
            {project.name}
          </Typography>
        </Box>
      </Box>
      <Typography variant="body2" color="text.secondary">
        {project.tasks} tasks
      </Typography>
      <Rating
        value={rating}
        readOnly
        onChange={(_, newValue) => {
          if (newValue !== null) {
            setRating(newValue);
            onRate(project.id, newValue);
          }
        }}
        sx={{ color: "#FFB800" }}
      />
      {project.isRated ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "end",
            width: "75px",
          }}
        >
          <Button>
            <Image priority src={EditIcon} alt="Edit Project Rating" />
          </Button>
        </Box>
      ) : (
        <Button
          variant="contained"
          sx={{
            color: "white",
            width: "75px",
            bgcolor: "#468585",
            "&:hover": {
              bgcolor: "#498989",
            },
            p: 0.5,
          }}
          endIcon={<ArrowForwardIos />}
        >
          Rate
        </Button>
      )}
    </ListItem>
  );
}
