import axios from 'axios';

const API_URL = 'http://localhost:8080/api/ai/';

// Get user token from local storage or state
const getToken = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return user?.accessToken;
}

const processText = async (text, command, targetLanguage = 'en') => {
    const token = getToken();
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const response = await axios.post(API_URL + 'process', {
        text,
        command,
        targetLanguage,
    }, config);

    return response.data;
};

const aiService = {
    processText,
};

export default aiService;
