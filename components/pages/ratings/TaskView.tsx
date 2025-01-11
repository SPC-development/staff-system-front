"use client";

import { Box, Typography, Avatar, Chip } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

import TaskList from "@/components/molecules/TaskList";
import RatingSection from "@/components/pages/ratings/sections/RatingSection";
import PageHeader from "@/components/ui/navigation/PageHeader";

import { DesignerTasks, DesignerData } from "@/mock/DesignerTasks";

export default function TaskView() {
  const handleSaveRating = (rating: number) => {
    console.log("Saving rating:", rating);
  };

  return (
    <Box sx={{ mx: "auto", p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <PageHeader title={DesignerData.role} addBackButton={true} />
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ width: 40, height: 40 }} />
          <Typography>{DesignerData.name}</Typography>
        </Box>
        <Typography sx={{ color: "#2FB896" }}>
          {DesignerData.project}
        </Typography>
      </Box>

      <TaskList tasks={DesignerTasks} />
      <RatingSection onSave={handleSaveRating} />
    </Box>
  );
}
