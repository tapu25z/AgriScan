FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY backend/spring/pom.xml pom.xml
COPY backend/spring/src src
RUN mvn -DskipTests package

FROM eclipse-temurin:21-jre-jammy
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build /workspace/target/agri-scan-api-1.0.0-SNAPSHOT.jar /app/app.jar
EXPOSE 4000
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
