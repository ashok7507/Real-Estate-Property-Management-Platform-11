## $${\color{blue} \textbf{Set} \textbf{Up}  \ \textbf{Angular} \ \textbf{Frontend}}$$

This guide provides step-by-step instructions for setting up an Angular project from scratch on an Ubuntu machine.
### Install AWS CLI 
````
sudo apt install unzip -y
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
````
````
aws configure
````

## Step 1: Install Node.js 16 and npm

```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs
```
## Step 2: Check Node.js 16 and npm versions

```bash
node -v
npm -v
```
## Step 3: Frontend dependencies install
```bash
npm install
```
## Step 4: Verify Angular CLI installation
```bash
npx ng serve --host 0.0.0.0 --port 4200
```
## Step 5: Connect to backend server
````
cd src/app/services
sudo nano worker.service.ts
````
Note: add public-ip of backend server

## Step 6: Install project dependencies (if needed)

```bash
npm install
ng build 
sudo ng serve --host 0.0.0.0 --port=80
```

