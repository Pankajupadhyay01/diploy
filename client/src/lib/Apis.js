import axios from "axios"
const base = "http://localhost:5000"
export const createUser = async (userData, onClose, setIsLogin) => {

    const res = await axios.post(`${base}/api/auth/create`, userData)

    if (res.status == 201) {
        console.log(res.data.user);
        const userId = res.data.user.id;
        localStorage.setItem('userId', userId);
        setIsLogin(userId);
        onClose();
        return;
    }
    alert('Error creating user')

}

export const getUserById = async (userId) => {
    try {
        const res = await axios.get(`${base}/api/users/${userId}`)
        return res.data
    } catch (error) {
        console.error('Error fetching user:', error)
        return null
    }
}

export const getMessages = async () => {
    try {
        const res = await axios.get(`${base}/api/messages/all`)
        return res.data
    } catch (error) {
        console.error('Error fetching messages:', error)
        return []
    }
}