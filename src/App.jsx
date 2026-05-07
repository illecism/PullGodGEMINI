// Make sure to add these clean imports to the top of your App.jsx file
import { analyzeCardWithGemini } from './services/gemini';

// Inside your main App function, swap the old fetch function for this clean block:
const analyzeCard = async () => {
  if (!frontData) return;
  setLoading(true);
  setError(null);
  setResult(null);

  try {
    // Passes the raw images straight to your clean Gemini wrapper
    const data = await analyzeCardWithGemini(frontData.base64, backData?.base64);
    
    // Tracks if back was used for visual rendering labels
    data._usedBack = !!backData;
    setResult(data);
  } catch (err) {
    setError({
      stage: "Gemini Engine Analysis",
      message: err.message || "Failed parsing card data."
    });
  } finally {
    setLoading(false);
  }
};