# Wordlee

A browser-based word guessing game inspired by the already popular game [Wordle](https://www.nytimes.com/games/wordle/index.html). Built with Python and FastAPI, containerized with Docker, and deployed to AWS.

## Screenshots

<table>
  <tr>
    <td><img src="images/wordlee3.png" width="250"></td>
    <td><img src="images/wordlee2.png" width="250"></td>
    <td><img src="images/wordlee1.png" width="250"></td>
  </tr>
</table>

## Overview

Wordlee is a five-letter word guessing game inspired by the popular Wordle format.

Players have six attempts to identify a hidden word, receiving color-coded feedback after each guess to help narrow down the answer.

The application uses Python for game logic and FastAPI for backend API endpoints, while HTML, CSS, and JavaScript provide the browser interface.

## Features

- Five-letter word guessing gameplay
- Six attempts per game
- Color-coded feedback for letter placement
- New game functionality
- Dictionary-based word selection and validation
- Browser-based interface

## Technology Stack

| Category                | Technologies                          |
| ----------------------- | ------------------------------------- |
| Backend                 | Python, FastAPI                       |
| Frontend                | HTML, CSS, JavaScript                 |
| API                     | REST                                  |
| Containerization        | Docker                                |
| Container Registry      | Amazon ECR                            |
| Container Orchestration | Amazon ECS                            |
| Compute                 | AWS Fargate                           |
| Networking              | Amazon VPC, Subnets, Internet Gateway |
| Load Balancing          | AWS Application Load Balancer         |
| Security                | AWS Security Groups                   |

## AWS Architecture

Wordlee is deployed on AWS using managed container infrastructure.

### AWS Components

1. **Amazon ECR** – Stores the Docker image.
2. **Amazon ECS** – Manages the application service and tasks.
3. **AWS Fargate** – Runs the Docker container without requiring server management.
4. **Amazon VPC** – Provides the network infrastructure.
5. **Subnets** – Distribute network resources across Availability Zones.
6. **Internet Gateway** – Provides internet connectivity.
7. **Application Load Balancer** – Receives incoming public HTTP requests.
8. **Target Group** – Routes requests to healthy application containers.
9. **Security Groups** – Control traffic between the load balancer and application.

### Request Flow

```
User Browser
     |
     v
Application Load Balancer
     |
     v
Target Group
     |
     v
ECS Service
     |
     v
AWS Fargate
     |
     v
Wordlee Docker Container
     |
     v
FastAPI / Python Application
```

## Project Structure

```
wordlee/
│
├── app/
│   ├── game.py
│   ├── main.py
│   └── words.py
│
├── web/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── words/
│   └── dictionary.txt
│
├── images/
│   ├── wordlee1.png
│   ├── wordlee2.png
│   └── wordlee3.png
│
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

## Project Goals

This project provided hands-on experience with:

- Building a Python application with FastAPI.
- Separating backend game logic from frontend presentation.
- Containerizing an application with Docker.
- Publishing container images to Amazon ECR.
- Deploying and running containers with Amazon ECS and AWS Fargate.
- Configuring AWS networking, security groups, and load balancing.
- Making a containerized application publicly accessible through AWS.
