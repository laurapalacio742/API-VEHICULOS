import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

let vehicles = [
  { id: 1, brand: "Toyota", model: "Hilux", year: 2020, available: true },
  { id: 2, brand: "Chevrolet", model: "Spark", year: 2018, available: false }
];

app.get("/vehicles", (req: Request, res: Response) => {
  res.json(vehicles);
});

app.get("/available-vehicles", (req: Request, res: Response) => {
  const availableVehicles = vehicles.filter(v => v.available);
  res.json(availableVehicles);
});

app.post("/vehicles", (req: Request, res: Response) => {
  const { brand, model, year } = req.body;

  if (!brand || !model || !year) {
    return res.status(400).json({ message: "Missing vehicle data" });
  }

  const newVehicle = {
    id: vehicles.length ? vehicles[vehicles.length - 1].id + 1 : 1,
    brand,
    model,
    year,
    available: true
  };

  vehicles.push(newVehicle);
  res.json({ message: "Vehicle added successfully", vehicle: newVehicle });
});

app.put("/vehicles", (req: Request, res: Response) => {
  const { id, brand, model, year, available } = req.body;

  if (!id || !brand || !model || !year || available === undefined) {
    return res.status(400).json({ message: "Missing vehicle data" });
  }

  const index = vehicles.findIndex(v => v.id === id);

  if (index !== -1) {
    vehicles[index] = { id, brand, model, year, available };
    res.json({ message: "Vehicle updated successfully" });
  } else {
    vehicles.push({ id, brand, model, year, available });
    res.json({ message: "Vehicle added successfully" });
  }
});

app.patch("/vehicles", (req: Request, res: Response) => {
  const { id, ...updates } = req.body;
  const vehicle = vehicles.find(v => v.id === id);

  if (!vehicle) {
    return res.status(404).json({ message: "Vehicle not found" });
  }

  Object.assign(vehicle, updates);
  res.json({ message: "Vehicle partially updated", vehicle });
});

app.delete("/vehicles", (req: Request, res: Response) => {
  const { id } = req.body;
  const index = vehicles.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Vehicle not found" });
  }

  vehicles.splice(index, 1);
  res.json({ message: "Vehicle deleted successfully" });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
