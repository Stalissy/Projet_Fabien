Je développe une application en java avec les outils spring boot pour le backend et react pour le frontend.
J'utilise une base de donnée mariadb. je m'y connecte en ADODB

VS Code : 
	Extension
		Extension pack for Java
		Project manager for Java
		Language Support for Java
		Test Runner for Java
		vscode-icons
		Better Comments
		GitHub Pull Requests
		Live Server
		Maven for Java
		Prettier
		Spring boot Dashboard
		Spring boot Extension pack
		Spring boot Tools
		Spring Initializr Java Support (non y'a pas de faute d'orthographe)
		Dracula At Night
		
Spring Boot
	https://start.spring.io/
	
	
Java
	télécharger Temurin
	https://adoptium.net/
		
	
Une fois Java installé, le plus simple est start.spring.io : vous choisissez les dépendances, il génère un projet prêt à compiler avec Maven ou Gradle.
Lancer le back end
	./mvnw spring-boot:run

Lancer le front end
	npm run dev


Ajouter dans properties
	spring.datasource.url=jdbc:mariadb://localhost:3306/SUPREME_NBS_TEST_2026
	spring.datasource.username=user
	spring.datasource.password=mdp
	spring.datasource.driver-class-name=org.mariadb.jdbc.Driver

Ajouter dans pom.xml
		<!--Connection DB-->
		<dependency>
            <groupId>org.mariadb.jdbc</groupId>
            <artifactId>mariadb-java-client</artifactId>
            <scope>runtime</scope>
        </dependency>
		<!--JDBC-->
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-jdbc</artifactId>
		</dependency>
		<!--JPA/Hibernate-->
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-data-jpa</artifactId>
		</dependency>


Champ 
	n°vélo
	modèle
	genre
	marque
	couleur
	Frien
	Pneu
	Pédalier
	Pignon
	Roue
	Dirréction
	Photo












