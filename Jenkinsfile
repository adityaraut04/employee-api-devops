
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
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
                    for i in $(seq 1 10)
                    do
                        if docker exec employee-api node -e "require('http').get('http://localhost:3000/health',r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"
                        then
                            echo "Health Check Passed!"
                            exit 0
                        fi

                        echo "Application is not ready. Retrying... Attempt $i"
                        sleep 2
                    done

                    echo "Health Check Failed!"
                    docker logs employee-api
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment Successful!'
        }

        failure {
            echo 'Pipeline Failed!'
        }
    }
}
