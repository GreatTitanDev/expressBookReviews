url -sS http://localhost:5000/ | tee evidence/1_getallbooks.txt
echo -e "\n\n--- ISBN ---"
curl -sS http://localhost:5000/isbn/1 | tee evidence/2_getbooksbyISBN.txt
echo -e "\n\n--- AUTHOR ---"
curl -sS "http://localhost:5000/author/Chinua%20Achebe" | tee evidence/3_getbooksbyauthor.txt
echo -e "\n\n--- TITLE ---"
curl -sS "http://localhost:5000/title/Things%20Fall%20Apart" | tee evidence/4_getbooksbytitle.txt
echo -e "\n\n--- REVIEWS ---"
curl -sS http://localhost:5000/review/1 | tee evidence/5_getbookreview.txt
