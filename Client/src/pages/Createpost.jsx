import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import MagicButton from "../components/ui/MagicButton";
import apiClient from "../lib/apiClient";
import { GENERATE, POST } from "../lib/utils";
import { getRandomPrompt } from "../utils";

const Createpost = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    prompt: "",
    photo: "",
  });

  const [generatingImg, setGeneratingImg] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSurpriseMe = async () => {
  if (!form.name.trim()) {
    alert("Please enter your name before generating a surprise prompt.");
    return;
  }

  const randomPrompt = getRandomPrompt(form.prompt);

  setForm((prevForm) => ({
    ...prevForm,
    prompt: randomPrompt,
  }));

  setGeneratingImg(true);
  try {
    const response = await apiClient.post(GENERATE, { prompt: randomPrompt });

    // ✅ Check for URL instead of base64
    if (!response?.data?.imageData?.url) {
      alert("Error generating image");
      return;
    }

    setForm((prevForm) => ({
      ...prevForm,
      photo: response.data.imageData.url, // ✅ use Cloudinary URL
    }));
  } catch (error) {
    alert("Error generating image");
  } finally {
    setGeneratingImg(false);
  }
};

  const handleImageGeneration = async () => {
    if (!form.prompt) {
      alert("Please enter a prompt first.");
      return;
    }

    setGeneratingImg(true);
    try {
      const response = await apiClient.post(GENERATE, { prompt: form.prompt });

      // ✅ Check for URL instead of base64
      if (!response?.data?.imageData?.url) {
        alert("Error generating image");
        return;
      }

      setForm((prevForm) => ({
        ...prevForm,
        photo: response.data.imageData.url, // ✅ use Cloudinary URL
      }));
    } catch (error) {
      alert("Error generating image");
    } finally {
      setGeneratingImg(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.prompt && form.photo) {
      setLoading(true);
      try {
        const response = await apiClient.post(POST, { ...form });
        if (response?.data?.success) {
          navigate("/");
        }
      } catch (error) {
        alert("Error creating post");
      } finally {
        setLoading(false);
      }
    } else {
      alert("Please generate an image first.");
    }
  };

  const handleDownloadImage = () => {
    if (!form.photo) {
      alert("Please generate an image first.");
      return;
    }

    const link = document.createElement("a");
    link.href = form.photo;
    link.download = `generated_image_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="container max-w-3xl mx-auto px-4">
      <div>
        <h1 className="font-extrabold text-amber-50 text-3xl sm:text-4xl">
          Create
        </h1>
        <p className="mt-2 text-blue-50 text-base sm:text-lg">
          Create stunning images with the power of AI
        </p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <FormField
          label="Your Name"
          placeholder="Rohit Agrawal"
          type="text"
          name="name"
          value={form.name}
          handleChange={handleChange}
        />

        <FormField
          label="Prompt"
          placeholder="A beautiful sunset over the mountains"
          type="text"
          name="prompt"
          value={form.prompt}
          handleChange={handleChange}
          isSurpriseMe
          handleSurpriseMe={handleSurpriseMe}
        />

 <div className="flex justify-center">
  <div className="relative bg-fuchsia-100 border border-gray-300 text-gray-900 text-sm 
    rounded-lg focus:ring-[#4649ff] focus:border-[#4649ff] outline-none 
    aspect-square w-full max-w-md flex items-center justify-center overflow-hidden">

    {form.photo ? (
      <img
        src={form.photo}
        alt={form.prompt}
        className="w-full h-full object-contain"
      />
    ) : (
      <img
        src="./p.png"
        alt="preview"
        className="w-24 h-24 object-contain opacity-30"
      />
    )}

    {generatingImg && (
      <div className="absolute inset-0 flex justify-center items-center bg-[rgba(0,0,0,0.5)]">
        <Loader />
      </div>
    )}
  </div>
</div>


        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <MagicButton
            title={generatingImg ? "Generating..." : "Generate"}
            position="right"
            handleClick={handleImageGeneration}
            otherClasses="w-full sm:w-auto"
          />

          <MagicButton
            title={loading ? "Sharing..." : "Share with the community"}
            position="right"
            handleClick={handleSubmit}
            otherClasses="w-full sm:w-auto "
          />

          <MagicButton
            title="Download Image"
            position="right"
            handleClick={handleDownloadImage}
            otherClasses={`w-full sm:w-auto ${
              !form.photo ? "opacity-50 cursor-not-allowed" : ""
            } `}
            disabled={!form.photo}
          />
        </div>
      </form>
    </section>
  );
};

export default Createpost;
