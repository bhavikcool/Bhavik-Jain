import java.util.Arrays;
import java.util.List;

public class BhavikPortfolio {
    public static void main(String[] args) {
        printHeader();
        printAcademicProfile();
        printLeadershipProfile();
        printCareerGoal();
        printRoadmap();
        printProjectIdeas();
        printContactNote();
    }

    private static void printHeader() {
        line();
        System.out.println("BHAVIK JAIN - STUDENT PORTFOLIO");
        line();
        System.out.println("Age: 16");
        System.out.println("Location: Chennai, India");
        System.out.println("Profile: Aspiring technology + business leader");
        System.out.println();
    }

    private static void printAcademicProfile() {
        System.out.println("ACADEMICS");
        line();
        System.out.println("ICSE (Vellore International School, Chennai) - Completed Grade 10");
        System.out.println("Subjects: Physics, Chemistry, Biology, Mathematics,");
        System.out.println("          Computer Applications (Java), English,");
        System.out.println("          Geography, History and Civics");
        System.out.println("Highlight: 97/100 in Computer Applications");
        System.out.println();

        System.out.println("Current: Cambridge AS Level");
        System.out.println("Subjects: Mathematics, Physics, Computer Science, English");
        System.out.println();
    }

    private static void printLeadershipProfile() {
        System.out.println("LEADERSHIP & ACTIVITIES");
        line();
        List<String> activities = Arrays.asList(
                "Football Goalkeeper - discipline, team communication, resilience under pressure",
                "Model United Nations (MUN) - public speaking, diplomacy, structured debate",
                "AI Workshops - practical exposure to artificial intelligence",
                "IAYP Silver - leadership, community service, endurance and skill development"
        );

        for (String activity : activities) {
            System.out.println("- " + activity);
        }
        System.out.println();
    }

    private static void printCareerGoal() {
        System.out.println("LONG-TERM GOAL");
        line();
        System.out.println("Build a globally competitive profile for internships/roles at");
        System.out.println("top technology companies such as Microsoft, Apple, or Samsung.");
        System.out.println();
    }

    private static void printRoadmap() {
        System.out.println("STRATEGIC ROADMAP (AGE 16+)");
        line();
        System.out.println("Next 6 months:");
        System.out.println("1) Build and publish 2 Java projects on GitHub with clean README files.");
        System.out.println("2) Participate in at least 1 hackathon or coding competition.");
        System.out.println("3) Improve communication by doing 1 public speaking activity each month.");
        System.out.println("4) Create a one-page resume and a LinkedIn profile.");
        System.out.println();

        System.out.println("Next 12-24 months:");
        System.out.println("1) Build a portfolio in Java + beginner AI projects.");
        System.out.println("2) Apply for startup internships, summer programs, and research opportunities.");
        System.out.println("3) Document outcomes: certificates, awards, project demos, references.");
        System.out.println("4) Develop a niche at the intersection of technology, leadership, and business.");
        System.out.println();
    }

    private static void printProjectIdeas() {
        System.out.println("STARTER PROJECT IDEAS (JAVA)");
        line();
        System.out.println("- Student Management System (CRUD + file storage)");
        System.out.println("- Quiz Application (timed quiz + score tracking)");
        System.out.println("- Personal Finance Tracker (monthly budget + reports)");
        System.out.println("- MUN Preparation Helper (topic notes + country position summaries)");
        System.out.println();
    }

    private static void printContactNote() {
        System.out.println("NOTE");
        line();
        System.out.println("This Java program is a base portfolio profile and action plan.");
        System.out.println("You can customize this file with your achievements and links.");
        line();
    }

    private static void line() {
        System.out.println("------------------------------------------------------------");
    }
}
