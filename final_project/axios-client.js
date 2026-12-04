const {
  getAllBooks,
  getBooksByISBN,
  getBooksByAuthor,
  getBooksByTitle
} = require('./router/general.js');

async function run() {
  try {
    const [allBooks, isbnResult, authorResult, titleResult] = await Promise.all([
      getAllBooks(),
      getBooksByISBN(process.argv[2] || '1'),
      getBooksByAuthor(process.argv[3] || 'Chinua Achebe'),
      getBooksByTitle(process.argv[4] || 'Things Fall Apart')
    ]);

    console.log('All books:', JSON.stringify(allBooks, null, 2));
    console.log('ISBN search:', JSON.stringify(isbnResult, null, 2));
    console.log('Author search:', JSON.stringify(authorResult, null, 2));
    console.log('Title search:', JSON.stringify(titleResult, null, 2));
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    process.exitCode = 1;
  }
}

run();
