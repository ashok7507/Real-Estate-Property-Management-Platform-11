## $${\color{blue} \textbf{Set} \textbf{Up}  \ \textbf{Backend}}$$

This guide provides step-by-step instructions for setting up and running a Spring backend application on Ubuntu.

## Prerequisites
- Ubuntu operating system
- Internet connection

## Instructions

1. **Update apt package index:**

    ```bash
    sudo apt update
    ```

2. **Install OpenJDK 8:**

    ```bash
    sudo apt install openjdk-8-jdk
    ```

3. **Install Maven:**

    ```bash
    sudo apt install maven
    ```
4. **Create Database Connection with backend:**
   ```bash
   vim /src/main/resources/application.properties
   ```
   Note: 1. add db-endpoint 2. username 3. password
   
5. **Build the project using Maven:**

    ```bash
    mvn clean package -Dmaven.test.skip=true
    ```

6. **Run the application:**

    ```bash
    java -jar target/spring-backend-v1.jar
    ```

## Notes
- Make sure you have the necessary permissions to execute the commands with `sudo`.
- Ensure that you have the appropriate Java and Maven versions compatible with your Spring application.
- Adjust the file paths and application names as per your project's structure.

Feel free to modify this guide according to your specific requirements.

## Deploying on k8s  

```bash  
cd /speing-backend  
```  
```bash  
docker build -t realstate-backend .
```  
then push this image to dockerhub  

```bash  
nano spring-backend/.env  
```  
```bash  
DB_URL=jdbc:mariadb://database-1.c3c0ueimsz2i.ap-south-1.rds.amazonaws.com:3306/realestate_db?sslMode=verify-full&serverSslCert=/etc/ssl/aws-rds/global-bundle.pem
DB_USERNAME=admin
DB_PASSWORD=Passwd123$  
```
```bash  
kubectl create namespace realestate      # skip if it already exists
kubectl create secret generic db-secret -n realestate \
  --from-env-file=spring-backend/.env   
```  
```bash  
kubectl get secret db-secret -n realestate
kubectl describe secret db-secret -n realestate  
```  
```bash  
sudo vim deployment.yaml
```  
```bash  
kubectl apply -f deployment.yaml -n realstate  
```  
```bash  
sudo vim svc.yaml  
```  
```bash  
kubectl apply -f svc.yaml -n realstate  
```  
```bash  
kubectl port-forward svc/realstate-service 8083:80 -n realestate --address 0.0.0.0  &  
```  
