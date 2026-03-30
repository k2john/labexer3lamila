export const connectDB = async () => {
  try {
    console.log("Mock DB Connected");
  } catch (error) {
    console.error("DB Connection Error:", error);
    process.exit(1);
  }
};