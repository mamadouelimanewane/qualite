export default function PlaceholderPage() {
    return (
        <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
            <div className="p-4 bg-gray-100 rounded-full">
                <span className="text-4xl">🚧</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Module en Construction</h2>
            <p className="text-gray-500 max-w-md">
                Cette fonctionnalité est en cours de développement. Revenez bientôt pour découvrir les nouveautés.
            </p>
        </div>
    );
}
