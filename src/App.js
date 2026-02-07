import NavBar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import VideoDetails from './pages/VideoDetails';
import MyList from './pages/MyList';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';

function App() {
    return (
        <AuthProvider>
            <Router>

                <NavBar />

                <Routes>

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route
                        path="/"
                        element={
                            <PrivateRoute>
                                <Layout hero={{ title: "Whiplash", description: "A drummer's intense pursuit of greatness.", duration: 106, releaseYear: 2014, type: "FILM", category: "Drame", rating: 4.5, image: "https://pbs.twimg.com/media/GoKKb9dWEAAx28I.jpg" }}>
                                    <Home />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/video/:id"
                        element={
                            <PrivateRoute>
                                    <VideoDetails />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/mylist"
                        element={
                            <PrivateRoute>
                                <Layout hero={{ title: "Whiplash", description: "A drummer's intense pursuit of greatness.", duration: 106, releaseYear: 2014, type: "FILM", category: "Drame", rating: 4.5, image: "https://www.pixground.com/wp-content/uploads/2023/05/Yoriichi-Tsugikuni-Demon-Slayer-4K-Anime-Wallpaper-1081x608.jpg" }}>
                                    <MyList />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
