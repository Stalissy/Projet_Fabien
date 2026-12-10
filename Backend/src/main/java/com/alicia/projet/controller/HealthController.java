//package Backend.Fabien.Backend.controller;

//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.RestController;
//import javax.sql.DataSource;
//import java.sql.Connection;
//import java.sql.SQLException;

//@RestController
//public class HealthController {

//    @Autowired
//    private DataSource dataSource;

//    @GetMapping("/db-check")
//    public String checkDb() {
//        try (Connection conn = dataSource.getConnection()) {
//            return "✅ Connecté à : " + conn.getCatalog();
//        } catch (SQLException e) {
//            return "❌ Erreur : " + e.getMessage();
//        }
//    }
//}