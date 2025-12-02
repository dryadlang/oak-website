#!/bin/bash
for file in *.rs; do
  echo "Processing $file..."
  
  # 1. Update imports
  sed -i 's|^use dryad_lexer::{Lexer, Token};|use dryad_lexer::{Lexer, token::{Token, TokenWithLocation}};|' "$file"
  
  # 2. Fix next_token().unwrap() comparisons
  sed -i 's|lexer\.next_token()\.unwrap(), Token::|lexer.next_token().unwrap().token, Token::|g' "$file"
  
  # 3. Fix tokenize_all pattern (Token::Eof => break)
  sed -i 's|Token::Eof => break|tok if tok.token == Token::Eof => break|' "$file"
  
  # 4. Fix tokenize_all token push
  sed -i 's|token => tokens\.push(token)|tok => tokens.push(tok.token)|' "$file"
  
  # 5. Fix simple token variable comparisons (not in arrays)
  # This is tricky - only for standalone token variables
  perl -i -pe 's/assert_eq!\((\w+),\s*Token::/assert_eq!($1.token, Token::/ if !/\[/' "$file"
  
  # 6. Fix matches! for standalone tokens
  perl -i -pe 's/matches!\((\w+),\s*Token::/matches!($1.token, Token::/ if !/\[/' "$file"
done
