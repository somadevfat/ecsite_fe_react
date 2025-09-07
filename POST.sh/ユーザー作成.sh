   curl -X POST http://localhost:9999/api/users \
   -H "Content-Type: application/json" \
   -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBsaC5zYW5kYm94IiwibmFtZSI6IkFkbWluIFVzZXIiLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3NTY3MDU1OTYsImV4cCI6MTc1NjcwOTE5Nn0.0Zf1BaAn0rZU3f1K4ZqaqJHlL_oF2hwBcneNacdRbjo" \
   -d '{
      "name": "Taro",
      "email": "taro@taro.com",
      "password": "Password123!",
      "isAdmin": false
   }'
