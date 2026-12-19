import httpServer from "./index";

const PORT = Number(process.env.PORT) || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
