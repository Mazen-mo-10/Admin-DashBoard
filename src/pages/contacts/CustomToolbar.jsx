import { useState } from "react";
import { Box, IconButton, Menu, MenuItem, TextField } from "@mui/material";
import DensityMediumIcon from "@mui/icons-material/DensityMedium";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";

export default function CustomToolbar({ onSearch, onSetDensity, onExportCSV }) {
  const [anchorDensity, setAnchorDensity] = useState(null);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        px: 1,
        py: 1,
        bgcolor: "transparent",
      }}
    >
      {/* Search */}
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 240 }}
      >
        <SearchIcon />
        <TextField
          size="small"
          placeholder="Search..."
          fullWidth
          onChange={(e) => onSearch(e.target.value)}
        />
      </Box>

      {/* Density */}
      <IconButton
        onClick={(e) => setAnchorDensity(e.currentTarget)}
        title="Density"
      >
        <DensityMediumIcon />
      </IconButton>
      <Menu
        anchorEl={anchorDensity}
        open={Boolean(anchorDensity)}
        onClose={() => setAnchorDensity(null)}
      >
        <MenuItem
          onClick={() => {
            onSetDensity("compact");
            setAnchorDensity(null);
          }}
        >
          Compact
        </MenuItem>
        <MenuItem
          onClick={() => {
            onSetDensity("standard");
            setAnchorDensity(null);
          }}
        >
          Standard
        </MenuItem>
        <MenuItem
          onClick={() => {
            onSetDensity("comfortable");
            setAnchorDensity(null);
          }}
        >
          Comfortable
        </MenuItem>
      </Menu>

      {/* Export */}
      <IconButton
        title="Export CSV"
        onClick={() => {
          onExportCSV();
        }}
      >
        <DownloadIcon />
      </IconButton>
    </Box>
  );
}
