document.addEventListener('DOMContentLoaded', () => {

    const searchButton = document.getElementById('searchButton');
    const searchInput = document.getElementById('searchInput');
    const resultsGrid = document.getElementById('results-grid');
    const loadingMessage = document.getElementById('loading-message');

    
    const API_KEY = 'AIzaSyAIKMRHNdftGR8zjCE-9rTcdUXGC5WGj2U';

    
    const fetchBooks = async () => {
        const query = searchInput.value;
        if (query.trim() === '') {
            alert('Por favor, digite algo para buscar.');
            return;
        }

        
        resultsGrid.innerHTML = '';
        loadingMessage.classList.remove('hidden');

        try {
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&key=${API_KEY}&maxResults=20`);
            const data = await response.json();

            loadingMessage.classList.add('hidden'); 

            if (data.items && data.items.length > 0) {
                displayBooks(data.items);
            } else {
                resultsGrid.innerHTML = '<p>Nenhum livro encontrado.</p>';
            }
        } catch (error) {
            loadingMessage.classList.add('hidden');
            resultsGrid.innerHTML = '<p>Ocorreu um erro ao buscar. Tente novamente.</p>';
            console.error('Erro na busca:', error);
        }
    };

    
  const displayBooks = (books) => {
    resultsGrid.innerHTML = ''; 
    books.forEach(book => {
        const bookId = book.id; 
        const bookInfo = book.volumeInfo;
        const thumbnail = bookInfo.imageLinks?.thumbnail || 'https://via.placeholder.com/150x200.png?text=No+Cover';
        const title = bookInfo.title;
        const author = bookInfo.authors ? bookInfo.authors.join(', ') : 'Autor desconhecido';

       
        const bookLink = document.createElement('a');
        bookLink.href = `book.html?id=${bookId}`; 
        bookLink.classList.add('book-card-link'); 
        bookLink.innerHTML = `
            <div class="book-card">
                <img src="${thumbnail}" alt="Capa do livro ${title}">
                <h3>${title}</h3>
                <p>${author}</p>
            </div>
        `;
        resultsGrid.appendChild(bookLink);
    });
};

    
    searchButton.addEventListener('click', fetchBooks);
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            fetchBooks();
        }
    });

});