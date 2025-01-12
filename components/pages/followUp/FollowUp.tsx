"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/navigation/PageHeader";
import {
  Box,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
} from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";

import { RECENT_PROJECTS } from "@/mock/RecentProjects";

export default function FollowUp() {
  const [project, setProject] = useState(RECENT_PROJECTS[0].projectTitle); // demo value
  const [employee, setEmployee] = useState("Muhammad Fawad"); // demo value
  const [subject, setSubject] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (project !== "" && employee !== "" && subject !== "") {
      console.log("project:", project);
      console.log("employee:", employee);
      console.log("subject:", subject);
      console.log("attachment:", attachments);
      setProject("");
      setEmployee("");
      setSubject("");
      setAttachments([]);
    } else {
      console.log("Either Project, Subject or Employee are empty!");
    }
  };

  return (
    <Box sx={{ mx: "auto", p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ mb: 3 }}>
          <PageHeader title="Follow-Up Employees" addBackButton={false} />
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
            <Typography>You Can Contact With Any Employee Via Email</Typography>
          </Box>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Box
            sx={{ display: "flex", justifyContent: "space-between", gap: 4 }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                gap: 2,
              }}
            >
              <Typography variant="h6">Project</Typography>
              <Select
                id="project-value-select"
                value={project}
                label="Select Project"
                onChange={(event) => {
                  const newValue = event.target.value;
                  newValue && setProject(newValue);
                }}
                sx={{
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
              >
                {RECENT_PROJECTS.map((project) => (
                  <MenuItem key={project.id} value={project.projectTitle}>
                    {project.projectTitle}
                  </MenuItem>
                ))}
              </Select>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                gap: 2,
              }}
            >
              <Typography variant="h6">Employee</Typography>
              <Select
                id="employee-value-select"
                value={employee}
                label="Select Project"
                onChange={(event) => {
                  const newValue = event.target.value;
                  newValue && setEmployee(newValue);
                }}
                sx={{
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
              >
                <MenuItem value="Muhammad Fawad">Muhammad Fawad</MenuItem>
                <MenuItem value="Salman Iyad">Salman Iyad</MenuItem>
                <MenuItem value="Ahmed Khalid">Ahmed Khalid</MenuItem>
              </Select>
            </Box>
          </Box>
          <Typography variant="h6">The Subject</Typography>
          <TextField
            label="The Subject"
            variant="outlined"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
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
          <Typography variant="h6">Attachment</Typography>
          <Box
            sx={{ display: "flex", alignItems: "center", position: "relative" }}
          >
            <TextField
              fullWidth
              value={attachments.map((file) => file.name).join(", ")}
              placeholder="Upload Attachment"
              onClick={() => document.getElementById("file-input")?.click()}
              slotProps={{
                input: {
                  readOnly: true,
                  sx: {
                    bgcolor: "#2FB8960D",
                    "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                  },
                },
              }}
            />
            <input
              id="file-input"
              type="file"
              hidden
              multiple
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const files = e.target.files;
                if (files) setAttachments(Array.from(files));
              }}
            />
            <Button
              sx={{
                position: "absolute",
                right: 8,
                p: 1,
                "& svg": {
                  transform: "scaleX(-1) rotate(-45deg)",
                },
              }}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <AttachFileIcon
                sx={{
                  width: 30,
                  height: 25,
                }}
              />
            </Button>
          </Box>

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
