export default function AuthLoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
      <div className="flex flex-col items-center space-y-4">
        {/* Modern spinning loader */}
        <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>

        {/* Loading text */}
        <div className="text-gray-600 font-medium">
          Verifying authentication...
        </div>
      </div>
    </div>
  );
}
