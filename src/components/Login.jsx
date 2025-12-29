import { useState } from 'react';
import { login } from '../api/auth';

function Login({ onSwitch, onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setError('');
        if (!email || !password) {
            setError('Zəhmət olmasa bütün xanaları doldurun');
            return;
        }

        setLoading(true);
        console.log(' Login attempt:', { email, password: '***' });

        try {
            const res = await login(email, password);
            console.log(' Full response object:', res);
            console.log(' Response keys:', Object.keys(res));
            console.log(' accessToken:', res.accessToken);
            console.log(' refreshToken:', res.refreshToken);
            console.log(' user:', res.user);

            if (!res.accessToken || !res.user) {
                console.error(' Invalid response format:', res);
                setError('API cavab formatı səhvdir');
                return;
            }

            localStorage.setItem('accessToken', res.accessToken);
            localStorage.setItem('refreshToken', res.refreshToken);
            localStorage.setItem('user', JSON.stringify(res.user));

            onLogin(res.user);
        } catch (err) {
            console.error(' Full error object:', err);
            console.error(' Error response:', err.response);
            console.error(' Error status:', err.response?.status);
            console.error(' Error data:', err.response?.data);

            const status = err.response?.status;
            const message = err.response?.data?.message;

            if (status === 401) {
                setError('Email və ya parol səhvdir');
            } else if (status === 400) {
                setError(message || 'Sorğu səhvdir');
            } else {
                setError(message || 'Xəta baş verdi');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Giriş</h2>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                        placeholder="email@example.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Parol</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                        disabled={loading}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                        placeholder="••••••••"
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-blue-400"
                >
                    {loading ? 'Gözləyin...' : 'Daxil ol'}
                </button>
            </div>

            <p className="text-center text-gray-600 mt-6">
                Hesabınız yoxdur?{' '}
                <button
                    onClick={onSwitch}
                    className="text-blue-600 font-semibold hover:underline"
                >
                    Qeydiyyatdan keçin
                </button>
            </p>
        </div>
    );
}

export default Login;
