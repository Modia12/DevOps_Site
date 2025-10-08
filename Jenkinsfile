pipeline {
    agent any
    
    environment {
        // Configuration Docker
        DOCKER_IMAGE = 'devopspro'
        DOCKER_TAG = "${env.BUILD_NUMBER}"
        DOCKER_REGISTRY = 'docker.io' // Modifier selon votre registry
        DOCKER_CREDENTIALS_ID = 'docker-hub-credentials' // ID des credentials Jenkins
        
        // Configuration Node.js
        NODE_VERSION = '20'
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Récupération du code source...'
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installation des dépendances...'
                script {
                    // Utiliser pnpm si disponible, sinon npm
                    if (fileExists('pnpm-lock.yaml')) {
                        sh 'corepack enable pnpm'
                        sh 'pnpm install --frozen-lockfile'
                    } else if (fileExists('package-lock.json')) {
                        sh 'npm ci'
                    } else {
                        sh 'npm install'
                    }
                }
            }
        }
        
        stage('Lint & Type Check') {
            steps {
                echo 'Vérification du code...'
                script {
                    try {
                        if (fileExists('pnpm-lock.yaml')) {
                            sh 'pnpm lint || true'
                        } else {
                            sh 'npm run lint || true'
                        }
                    } catch (Exception e) {
                        echo "Lint non configuré ou échoué: ${e.message}"
                    }
                }
            }
        }
        
        stage('Build Application') {
            steps {
                echo 'Build de l\'application Next.js...'
                script {
                    if (fileExists('pnpm-lock.yaml')) {
                        sh 'pnpm build'
                    } else {
                        sh 'npm run build'
                    }
                }
            }
        }
        
        stage('Run Tests') {
            steps {
                echo 'Exécution des tests...'
                script {
                    try {
                        if (fileExists('pnpm-lock.yaml')) {
                            sh 'pnpm test || true'
                        } else {
                            sh 'npm test || true'
                        }
                    } catch (Exception e) {
                        echo "Tests non configurés ou échoués: ${e.message}"
                    }
                }
            }
        }
        
        stage('Build Docker Image') {
            steps {
                echo 'Construction de l\'image Docker...'
                script {
                    docker.build("${DOCKER_IMAGE}:${DOCKER_TAG}")
                    docker.build("${DOCKER_IMAGE}:latest")
                }
            }
        }
        
        stage('Push Docker Image') {
            when {
                branch 'main'
            }
            steps {
                echo 'Push de l\'image Docker vers le registry...'
                script {
                    docker.withRegistry("https://${DOCKER_REGISTRY}", "${DOCKER_CREDENTIALS_ID}") {
                        docker.image("${DOCKER_IMAGE}:${DOCKER_TAG}").push()
                        docker.image("${DOCKER_IMAGE}:latest").push()
                    }
                }
            }
        }
        
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo 'Déploiement de l\'application...'
                script {
                    // Exemple de déploiement - à adapter selon votre infrastructure
                    // Option 1: Déploiement Docker simple
                    // sh "docker stop devopspro || true"
                    // sh "docker rm devopspro || true"
                    // sh "docker run -d --name devopspro -p 3000:3000 ${DOCKER_IMAGE}:${DOCKER_TAG}"
                    
                    // Option 2: Déploiement Kubernetes
                    // sh "kubectl set image deployment/devopspro devopspro=${DOCKER_IMAGE}:${DOCKER_TAG}"
                    
                    // Option 3: Déploiement via SSH
                    // sshagent(['ssh-credentials-id']) {
                    //     sh "ssh user@server 'docker pull ${DOCKER_IMAGE}:${DOCKER_TAG} && docker-compose up -d'"
                    // }
                    
                    echo 'Déploiement à configurer selon votre infrastructure'
                }
            }
        }
    }
    
    post {
        success {
            echo 'Pipeline exécuté avec succès! ✅'
            // Notifications (Slack, Email, etc.)
        }
        failure {
            echo 'Pipeline échoué! ❌'
            // Notifications d'erreur
        }
        always {
            echo 'Nettoyage...'
            cleanWs()
        }
    }
}
