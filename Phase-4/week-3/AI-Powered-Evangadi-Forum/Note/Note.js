// Central routers: routes.js
    // backend/src/api/routes.js Open source file
        //  1 export const mainRouter = express.Router();
        //  2 mainRouter.use('/auth', authRoutes);
        //  3 mainRouter.use('/questions', questionsRoutes);
        //  4 mainRouter.use('/answers', answerRoutes);
        //  5 mainRouter.use('/rag', ragRoutes);


// backend / src / middleware / authentication.js;


// Backend / src / middleware / validation - handler.js; 

// backend / src / middleware / error - handler.js; 



// http://localhost:3777/api/questions




// backend/src/api/question/routes/question.routes.js


// backend/src/api/question/validations/question.validation.js

// backend/src/api/question/controller/question.controller.js 


// backend / src / api / question / service / question.service.js; 











// POSTMAN

// Milestone 1 - Authentication
//  Register User A (T-04)

// Request 1: Register 
// Method: POST

        // http://localhost:3777/api/auth/register
        // Select:
            // Body  Raw  JSON

        // Request body:

        // {
        //   "firstName": "Abel",
        //   "lastName": "Kebede",
        //   "email": "abel@gmail.com",
        //   "password": "123456"
        // }

        // Expected:

        // 201 Created
        // {
        //   "success": true,
        //   "message": "User registered successfully.",
        //   "user": {
        //     "id": 1,
        //     "firstName": "Abel",
        //     "lastName": "Kebede",
        //     "email": "abel@example.com"
        //   }
        // }


//  Login 
        // Method: POST

        // http://localhost:3777/api/auth/login
        // Body:

        // {
        //   "email": "abel@example.com",
        //   "password": "Pass123!"
        // }

        // Expected: 200 OK

        // {
        //   "success": true,
        //   "message": "Login successful.",
        //   "user": {
        //     "id": 1,
        //     "firstName": "Abel",
        //     "lastName": "Kebede",
        //     "email": "abel@example.com"
        //   },
        //   "token": "YOUR_JWT_TOKEN"
        // }






//  Questions — Milestone 2
// Request 3: Create Question (T-09)
// Method: POST

// http://localhost:3777/api/questions
// Authorization: Bearer Token .

// Body → Raw → JSON:

// {
//   "title": "How do I connect React to Express?",
//   "content": "I am building a React frontend and an Express backend. What is the correct way to configure an API request and handle the JSON response?"
// }












// Important distinction:
        // geminiTextCoach.service.js 
                // uses Gemini to generate human-readable suggestions.
        // vector.service.js 
                // uses Gemini to convert text into numerical vectors.
        // question.service.js 
                // coordinates the question database operations and semantic search.



