import aiplatform from "@google-cloud/aiplatform";
import helpers from "@google-cloud/aiplatform/build/src/helpers.js";
import { v2 as cloudinary } from "cloudinary";

const { PredictionServiceClient } = aiplatform.v1;

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID;
const LOCATION = "us-central1";
const MODEL_ID = "imagegeneration";

let credentials;
if (process.env.GOOGLE_CLOUD_CREDENTIALS) {
  try {
    credentials = JSON.parse(process.env.GOOGLE_CLOUD_CREDENTIALS);
    if (credentials.private_key) {
      credentials.private_key = credentials.private_key.replace(/\\n/g, "\n");
    }
  } catch (err) {
    console.error("ailed to parse GOOGLE_CLOUD_CREDENTIALS:", err.message);
  }
}

const clientOptions = {
  apiEndpoint: `${LOCATION}-aiplatform.googleapis.com`,
  credentials,
};
const predictionServiceClient = new PredictionServiceClient(clientOptions);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const generateImage = async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required." });
  }

  console.log(`🎨 Generating image for prompt: ${prompt}`);

  try {
    const endpoint = `projects/${PROJECT_ID}/locations/${LOCATION}/publishers/google/models/${MODEL_ID}`;

    const instances = [helpers.toValue({ prompt })];
    const parameters = helpers.toValue({
      sampleCount: 1,
    });

    const request = { endpoint, instances, parameters };

    const [response] = await predictionServiceClient.predict(request);

    if (!response.predictions || response.predictions.length === 0) {
      throw new Error("No prediction response received.");
    }

    const imagePrediction =
      response.predictions[0].structValue.fields.bytesBase64Encoded;
    const base64Image = imagePrediction?.stringValue;

    if (!base64Image) {
      throw new Error("No base64 image data found in response.");
    }

    const uploadResponse = await cloudinary.uploader.upload(
      `data:image/png;base64,${base64Image}`,
      { folder: "generated_images" }
    );

    console.log(`✅ Image uploaded to Cloudinary: ${uploadResponse.secure_url}`);

    res.status(200).json({
      success: true,
      message: "Image generated & uploaded successfully!",
      imageData: {
        url: uploadResponse.secure_url, 
      },
    });
  } catch (error) {
    console.error("Error generating/uploading image:", error.message);
    res.status(500).json({ success: false, error: "Failed to generate image." });
  }
};
