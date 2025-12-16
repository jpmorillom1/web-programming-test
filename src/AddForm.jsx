import * as React from "react";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { useParams } from "react-router-dom";

export default function AddForm({
  visible = false,
  onAdd,
  onClose,
  inventory,
}) {
  const [age, setAge] = React.useState("");
  const [cost, setCost] = React.useState("");
  const [inventory, setInventory] = React.useState("");
  const [size, setSize] = React.useState("");
  const { name } = useParams();

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://cdn-icons-png.flaticon.com/512/1822/1822045.png"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {name}
        </Typography>
        <Typography gutterBottom variant="h5" component="div">
          55$
        </Typography>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <TextField
            label="Inventory"
            value={inventory}
            onChange={(e) => setInventory(e.target.value)}
            size="small"
          />
          <TextField
            label="size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            size="small"
          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            size="small"
            sx={{ width: 96 }}
          />
          <Button type="submit" variant="contained">
            save
          </Button>
          <Button type="button" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
