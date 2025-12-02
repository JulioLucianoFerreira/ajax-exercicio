document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.querySelector('#name');
    const usernameElement = document.querySelector('#username');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link');

    const githubUserUrl = 'https://api.github.com/users/JulioLucianoFerreira';

    fetch(githubUserUrl)
        .then(function(res) {
            if (!res.ok) {
                throw new Error(`Erro ao buscar dados do usuário: ${res.status}`);
            }
            return res.json();
        })
        .then(function(json) {
            nameElement.innerText = json.name || 'Nome não definido'; 
            usernameElement.innerText = json.login;
            
            avatarElement.src = json.avatar_url; 
            
            followingElement.innerText = json.following;
            followersElement.innerText = json.followers;
            reposElement.innerText = json.public_repos;
            
            linkElement.href = json.html_url;
            linkElement.innerText = json.html_url;
        })
        .catch(function(error) {
            console.error('Ocorreu um erro na requisição:', error);
            nameElement.innerText = 'Erro ao carregar dados.';
        });
});