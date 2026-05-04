FROM mcr.microsoft.com/devcontainers/typescript-node

# Install the Azure Function tools
RUN npm i -g azure-functions-core-tools@4

# Install Dev Tunnel CLI (explicit, devcontainer-safe)
RUN curl -fsSL https://aka.ms/TunnelsCliDownload/linux-x64 \
    -o /usr/local/bin/devtunnel \
    && chmod +x /usr/local/bin/devtunnel
