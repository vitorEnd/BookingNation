document.addEventListener('DOMContentLoaded', () => {

    const bookDetailsContainer = document.getElementById('book-details-container');
    const loadingMessage = document.getElementById('loading-message');

    const API_KEY = 'AIzaSyAIKMRHNdftGR8zjCE-9rTcdUXGC5WGj2U';

    const getBookIdFromURL = () => {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    };

    const fetchBookDetails = async (bookId) => {
        if (!bookId) {
            bookDetailsContainer.innerHTML = '<p>ID do livro não encontrado.</p>';
            return;
        }

        try {
          
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes/${bookId}?key=${API_KEY}`);
            const book = await response.json();
            
            loadingMessage.classList.add('hidden'); 
            displayBookDetails(book);

        } catch (error) {
            loadingMessage.classList.add('hidden');
            bookDetailsContainer.innerHTML = '<p>Erro ao carregar os detalhes do livro.</p>';
            console.error('Erro:', error);
        }
    };

  
    const displayBookDetails = (book) => {
        const bookInfo = book.volumeInfo;
        const title = bookInfo.title || 'Título não disponível';
        const authors = bookInfo.authors ? bookInfo.authors.join(', ') : 'Autor desconhecido';
        const coverImage = bookInfo.imageLinks?.medium || bookInfo.imageLinks?.thumbnail || 'img/3bookspng.png';
        const description = bookInfo.description || 'Descrição não disponível.';

       
        let priceHTML = '<span class="price">Preço não disponível</span>';
        if (book.saleInfo && book.saleInfo.listPrice) {
            const price = book.saleInfo.listPrice.amount;
            const currency = book.saleInfo.listPrice.currencyCode;
           
            const formattedPrice = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: currency }).format(price);
            priceHTML = `<span class="price">${formattedPrice}</span>`;
        }
        
       
        document.title = title;

       
        bookDetailsContainer.innerHTML = `
            <div class="book-cover">
                <img src="${coverImage}" alt="Capa do livro ${title}">
            </div>
            <div class="book-info">
                <h1>${title}</h1>
                <p class="author">por ${authors}</p>
                ${priceHTML}
                <div class="description">
                    ${description}
                </div>
            </div>
        `;
    };

   
    const bookId = getBookIdFromURL();
    fetchBookDetails(bookId);

});