"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  List,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";

import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import ProjectRatingItem from "@/components/molecules/ProjectRatingItem";
import PageHeader from "@/components/ui/navigation/PageHeader";

import { PROJECT_RATINGS } from "@/mock/ProjectRatings";

export default function Ratings() {
  const [expanded, setExpanded] = useState<string | false>("panel1");
  const [ownerRating] = useState(4.5);

  const handleChange =
    (panel: string) => (_: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };

  const handleRate = (id: string, rating: number) => {
    console.log(`Rating project ${id} with ${rating} stars`);
  };

  return (
    <Box sx={{ mx: "auto", p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ mb: 3 }}>
          <PageHeader title="Ratings" addBackButton={false} />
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
            <Typography variant="h6">Owner Rating</Typography>
            <Rating
              value={ownerRating}
              readOnly
              precision={0.5}
              sx={{
                color: "#FFB800",
              }}
            />
          </Box>
        </Box>
        <Typography variant="h6" sx={{ color: "success.main", mb: 2 }}>
          My Rating
        </Typography>
      </Box>

      <Accordion
        expanded={expanded === "panel1"}
        onChange={handleChange("panel1")}
        sx={{
          "&:before": { display: "none" },
          boxShadow: "none",
          border:
            expanded === "panel1"
              ? "2px solid #2FB896 !important"
              : "1px solid",
          borderColor: "divider",
          borderRadius: "8px !important",
          mb: 2,
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            borderBottom: expanded === "panel1" ? 1 : 0,
            borderColor: "divider",
          }}
        >
          <Typography variant="h6">Law Website Project</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 2 }}>
          <List sx={{ p: 0 }}>
            {PROJECT_RATINGS.map((project) => (
              <ProjectRatingItem
                key={project.id}
                project={project}
                onRate={handleRate}
              />
            ))}
          </List>
        </AccordionDetails>
      </Accordion>

      <Accordion
        expanded={expanded === "panel2"}
        onChange={handleChange("panel2")}
        sx={{
          "&:before": { display: "none" },
          boxShadow: "none",
          border:
            expanded === "panel2"
              ? "2px solid #2FB896 !important"
              : "1px solid",
          borderColor: "divider",
          borderRadius: "8px !important",
        }}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Law Website Project</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>No ratings yet</Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
