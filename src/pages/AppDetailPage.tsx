import { useParams, Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import NewsletterModal from "../components/NewsletterModal";

type ModalState = {
  isOpen: boolean;
  url: string;
  type: "website" | "ios" | "android";
} | null;

export default function AppDetailPage() {
  const { id } = useParams<{ id: string }>();
  const app = useQuery(api.apps.getApp, { id: id as Id<"apps"> });
  const [modalState, setModalState] = useState<ModalState>(null);

  if (app === undefined) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (app === null) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">App Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            ← Back to directory
          </Link>
        </div>
      </div>
    );
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${
          i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  const generateUrlWithUTM = (baseUrl: string) => {
    try {
      const url = new URL(baseUrl);
      url.searchParams.set('utm_source', 'hockey-training-hub');
      url.searchParams.set('utm_medium', 'referral');
      url.searchParams.set('utm_campaign', 'app-directory');
      url.searchParams.set('utm_content', app?.title.toLowerCase().replace(/\s+/g, '-') || '');
      return url.toString();
    } catch {
      return baseUrl;
    }
  };

  const handleButtonClick = (url: string, type: "website" | "ios" | "android") => {
    const urlWithUTM = generateUrlWithUTM(url);
    setModalState({ isOpen: true, url: urlWithUTM, type });
  };

  const closeModal = () => {
    setModalState(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
        ← Back to directory
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{app.title}</h1>
            <p className="text-lg text-gray-600">by {app.creator}</p>
            {app.publisher !== app.creator && (
              <p className="text-sm text-gray-500">Published by {app.publisher}</p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Editor's Review</h2>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">{app.editorsReview}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Public Rating</h3>
                <div className="flex items-center">
                  {renderStars(app.publicSentiment)}
                  <span className="ml-2 text-lg font-medium text-gray-900">
                    {app.publicSentiment.toFixed(1)}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Focus Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {app.focusAreas.map((area) => (
                    <Link
                      key={area}
                      to={`/collection/focusArea/${area}`}
                      className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full hover:bg-blue-200 transition-colors"
                    >
                      {area}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Platforms</h3>
                <div className="flex flex-wrap gap-2">
                  {app.platforms.map((platform) => (
                    <Link
                      key={platform}
                      to={`/collection/platform/${platform}`}
                      className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      {platform}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Price</h3>
                <div className="space-y-2">
                  {app.actualPrice && (
                    <div className={`text-2xl font-bold ${
                      app.actualPrice === "Free" ? "text-green-600" : "text-gray-900"
                    }`}>
                      {app.actualPrice}
                    </div>
                  )}
                  <Link
                    to={`/collection/priceTier/${app.priceTier}`}
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      app.priceTier === 'free'
                        ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                      app.priceTier === 'budget'
                        ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                      app.priceTier === 'mid'
                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' :
                        'bg-purple-100 text-purple-800 hover:bg-purple-200'
                    }`}
                  >
                    {app.priceTier} tier
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skill Levels</h3>
                <div className="flex flex-wrap gap-2">
                  {app.skillLevels.map((level) => (
                    <Link
                      key={level}
                      to={`/collection/skillLevel/${level}`}
                      className="bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded-full hover:bg-indigo-200 transition-colors"
                    >
                      {level}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                {app.websiteUrl && (
                  <button
                    onClick={() => handleButtonClick(app.websiteUrl!, "website")}
                    className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium text-center flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    <span>Visit Website</span>
                  </button>
                )}

                {app.iosDownloadUrl && app.platforms.includes("iOS") && (
                  <button
                    onClick={() => handleButtonClick(app.iosDownloadUrl!, "ios")}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    <span>Download on App Store</span>
                  </button>
                )}

                {app.androidDownloadUrl && app.platforms.includes("Android") && (
                  <button
                    onClick={() => handleButtonClick(app.androidDownloadUrl!, "android")}
                    className="w-full bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-medium text-center flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.523 15.341c-.714 0-1.291-.578-1.291-1.291 0-.714.577-1.291 1.291-1.291.714 0 1.291.577 1.291 1.291 0 .713-.577 1.291-1.291 1.291zm-11.046 0c-.714 0-1.291-.578-1.291-1.291 0-.714.577-1.291 1.291-1.291.714 0 1.291.577 1.291 1.291 0 .713-.577 1.291-1.291 1.291zm10.935-5.946l1.456-2.521a.238.238 0 00-.087-.326.238.238 0 00-.326.087l-1.473 2.55a11.55 11.55 0 00-4.964-1.113c-1.808 0-3.49.429-4.964 1.113l-1.473-2.55a.238.238 0 00-.326-.087.238.238 0 00-.087.326l1.456 2.521C3.68 10.839 1.5 13.949 1.5 17.6h21c0-3.651-2.18-6.761-5.088-8.205z"/>
                    </svg>
                    <span>Get it on Google Play</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalState && (
        <NewsletterModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          destinationUrl={modalState.url}
          destinationType={modalState.type}
          appId={app._id}
          appTitle={app.title}
        />
      )}
    </div>
  );
}
