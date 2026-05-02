#include "splashkit.h"
string read_string(string prompt)
{
    write(prompt);
    return read_line();
}

void print_repeated(string text, int times, bool with_newline)
{
    int i = 0;
    while (i < times)
    {
        write(text);
        i++;
    }
    if (with_newline)
    {
        write_line("\n");
    }
}
void print_line(int length)
{
    print_repeated("-", length, true);
}

int read_integer(string prompt)
{
    string input = read_string(prompt);
    while (!is_integer(input))
    {
        write_line("please enter a whole number.");
        input = read_string(prompt);
    }
    return to_integer(input);
}
int read_double(string prompt)
{
    string input = read_string(prompt);
    while (!is_double(input))
    {
        write_line("please enter a whole number.");
        input = read_string(prompt);
    }
    return to_double(input);
}
bool read_bool(string prompt)
{
    string option;

    while (true)
    {
        option = to_lowercase(read_string(prompt));

        if (option == "yes" || option == "y")
            return true;

        if (option == "no" || option == "n")
            return false;

        write_line("Please enter yes or no.");
    }
}   
