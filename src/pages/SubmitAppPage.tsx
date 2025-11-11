import { useState } from "react";
import { useMutation } from "convex/react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { api } from "../../convex/_generated/api";

const focusAreaOptions = [
  "skating", "shooting", "stickhandling", "fitness", "tactics", 
  "positioning", "goaltending", "analytics", "special teams", "basics"
];

const platformOptions = ["iOS", "Android", "web"];
const priceTierOptions = ["budget", "mid", "premium"];
const skillLevelOptions = ["beginner", "intermediate", "elite", "pro"];

export default function SubmitAppPage() {
  const [formData, setFormData] = useState({
    title: "",
    creator: "",
    publisher: "",
    description: "",
    focusAreas: [] as string[],
    platforms: [] as string[],
    priceTier: "",
    actualPrice: "",
    skillLevels: [] as string[],
    downloadUrl: "",
    websiteUrl: "",
    submitterEmail: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitApp = useMutation(api.apps.submitApp);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (name: string, value: string) => {
    setFormData(prev => {
      const currentArray = prev[name as keyof typeof prev] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      return { ...prev, [name]: newArray };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.creator || !formData.description || 
        !formData.submitterEmail || !formData.priceTier ||
        formData.focusAreas.length === 0 || formData.platforms.length === 0 ||
        formData.skillLevels.length === 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await submitApp(formData);
      toast.success("App submitted successfully! We'll review it and get back to you.");
      setFormData({
        title: "",
        creator: "",
        publisher: "",
        description: "",
        focusAreas: [],
        platforms: [],
        priceTier: "",
        actualPrice: "",
        skillLevels: [],
        downloadUrl: "",
        websiteUrl: "",
        submitterEmail: "",
      });
    } catch (error) {
      toast.error("Failed to submit app. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
        ← Back to directory
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Submit Your Hockey Training App</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              App Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Creator *
              </label>
              <input
                type="text"
                name="creator"
                value={formData.creator}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Publisher
              </label>
              <input
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleInputChange}
                placeholder="Leave blank if same as creator"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Focus Areas * (select all that apply)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {focusAreaOptions.map(area => (
                <button
                  key={area}
                  type="button"
                  onClick={() => handleMultiSelect("focusAreas", area)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                    formData.focusAreas.includes(area)
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  } border`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Platforms * (select all that apply)
            </label>
            <div className="flex gap-2">
              {platformOptions.map(platform => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => handleMultiSelect("platforms", platform)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    formData.platforms.includes(platform)
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  } border`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Tier *
              </label>
              <select
                name="priceTier"
                value={formData.priceTier}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select price tier</option>
                <option value="budget">Budget ($)</option>
                <option value="mid">Mid-range ($$)</option>
                <option value="premium">Premium ($$$)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Actual Price
              </label>
              <input
                type="text"
                name="actualPrice"
                value={formData.actualPrice}
                onChange={handleInputChange}
                placeholder="e.g., Free, $4.99, $19.99/month"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skill Levels * (select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {skillLevelOptions.map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => handleMultiSelect("skillLevels", level)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    formData.skillLevels.includes(level)
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  } border`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website URL
            </label>
            <input
              type="url"
              name="websiteUrl"
              value={formData.websiteUrl}
              onChange={handleInputChange}
              placeholder="https://..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Download URL
            </label>
            <input
              type="url"
              name="downloadUrl"
              value={formData.downloadUrl}
              onChange={handleInputChange}
              placeholder="https://..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Email *
            </label>
            <input
              type="email"
              name="submitterEmail"
              value={formData.submitterEmail}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              We'll use this to contact you about your submission
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "Submit App"}
          </button>
        </form>
      </div>
    </div>
  );
}
