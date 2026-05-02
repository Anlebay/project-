#include <splashkit.h>
#include "utilities.h"
void draw_heading_title(int width)
{
    write("+");
    print_repeated("-", width, false);
    write_line("+");
}
void draw_title(string text, int width)
{
    write("|");
    int length = length_of(text);
    print_repeated(" ", 2, false);
    int right_arrow = width - 2 - length;
    write(text);
    print_repeated(" ", right_arrow, false);
    write_line("|");
}
void title(string text)
{
    draw_heading_title(26);
    draw_title(text, 26);
    draw_heading_title(26);
}
int main()
{
    string answer;
    string goals_input, behinds_input, name;
    int new_goals, new_behinds;

    title("Score Calculator");
    write_line("\n\n");
    write_line("Welcome to the AFL score calculator!");
    name = read_string("Enter team name: ");

    int goals = read_integer("Enter goals: ");
    int behinds = read_integer("Enter behinds: ");

    int score = goals * 6 + behinds;
    write_line("Current score: " + to_string(score));

    // choose option from menu
    do
    {
        title("Main menu");
        write_line("1: Update goals");
        write_line("2: Update behinds");
        write_line("3: Print details");
        write_line("4: Quit");
        draw_heading_title(26);

        int option = read_integer("Option: ");
        switch (option)
        {
        case 1:
            write_line("Current goals: " + to_string(goals));
            new_goals = read_integer("Enter new goals: ");
            goals = new_goals;
            write_line("Current score: " + to_string(score));
            break;

        case 2:
            write_line("Current behinds: " + to_string(behinds));
            new_behinds = read_integer("Enter new behinds: ");
            behinds = new_behinds;
            write_line("Current score: " + to_string(score));
            break;
        case 3:
            write_line(name + ":");
            print_repeated(" ", 4, false);
            write_line(to_string(goals) + " goals");
            print_repeated(" ", 4, false);
            write_line(to_string(behinds) + " behinds");
            write_line(to_string(score));
            break;
        case 4:
            answer = read_string("Are you sure going to quit? [Y/n]: ");
            while (answer != "y" && answer != "Y" && answer != "n" && answer != "N")
            {
                write_line("Please enter y or n");
                answer = read_string("Are you sure going to quit? [Y/n]: ");
            }
            write_line("Bye!");
            break;
        default:
            while (option < 1 || option > 4)
            {
                write_line("Please enter a number between 1 and 4");
                option = read_integer("Option: ");
            }
            break;
        }

    } while (answer != "Y" && answer != "y");
}