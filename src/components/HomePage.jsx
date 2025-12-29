import { logout, getStoredUser } from '../api/auth';

function HomePage({ onLogout }) {
    const user = getStoredUser();

    if (!user) {
        return (
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md text-center">
                <h2 className="text-2xl font-bold text-red-600 mb-4">İstifadəçi tapılmadı</h2>
                <button
                    onClick={() => {
                        logout();
                        onLogout();
                    }}
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                >
                    Çıxış
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Xoş gəldiniz!</h2>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <p className="text-gray-700 text-center">
                    <span className="font-semibold">Email:</span> {user.email}
                </p>
                <p className="text-gray-700 text-center mt-2">
                    <span className="font-semibold">Ad:</span> {user.firstName} {user.lastName}
                </p>
            </div>

            <button
                onClick={() => {
                    logout();
                    onLogout();
                }}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
                Çıxış
            </button>
        </div>
    );
}

export default HomePage;