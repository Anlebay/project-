#include "splashkit.h"
#include "utilities.h"
#include "splashkit-arrays.h"

class dice
{
    int sides;
    int value;

public:
    dice()
    {
        sides = 6;
        write_line("Sides: 6");
        value = rnd(1, sides);
    }
    int new_die()
    {
        sides = read_integer("Sides: ");
        return sides;
    }
    int roll_die()
    {
        value = rnd(1, sides);
        write_line(to_string(sides) + " sides: value is " + to_string(value));
        return value;
    }
};
enum menu
{
    ROLL_DIE = 1,
    GET_NEW_DIE,
    QUIT
};
void print_menu()
{
    write_line("1: Roll die");
    write_line("2: Get new die");
    write_line("3: Quit");
}

int main()
{
    dice xucxac;
    menu option;

    do
    {
        write_line();
        print_menu();
        option = (menu)read_integer("> ");
        switch (option)
        {
        case ROLL_DIE:

            xucxac.roll_die();
            break;

        case GET_NEW_DIE:

            xucxac.new_die();
            break;

        case QUIT:

            break;
        default:
            break;
        }
    } while (option != QUIT);
}
