pipeline {
    agent any

    environment {
        IMAGE_NAME = 'employee-api'
        CONTAINER_NAME = 'employee-api'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting source code'
                checkout scm
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t employee-api:${BUILD_NUMBER} .'
            }
        }

        stage('Deploy to DEV') {
            steps {
                sh '''
                    docker rm -f employee-api || true

                    docker run -d \
                    --name employee-api \
                    -p 3001:3000 \
                    employee-api:${BUILD_NUMBER}
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    docker exec employee-api node -e "require('http').get('http://localhost:3000/health', r => { console.log('HTTP Status:', r.statusCode); process.exit(r.statusCode === 200 ? 0 : 1) }).on('error', () => process.exit(1))"
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment Successful'
        }

        failure {
            echo 'Pipeline Failed'
        }
    }
}