#include "splashkit.h"
#include "useful.h"
int calculate_and_output_change(int change_value, int coin_value, string coin_text)
{
    int to_give;

    to_give = change_value / coin_value;

    write(to_string(to_give) + " x " + coin_text);
    return change_value - to_give * coin_value;
}
void get_coin(int coin_index, int &value, string &text)
{
    switch (coin_index)
    {
    case 0:
        value = 200;
        text = "$2";
        break;
    case 1:
        value = 100;
        text = "$1";
        break;
    case 2:
        value = 50;
        text = "50c";
        break;
    case 3:
        value = 20;
        text = "20c";
        break;
    case 4:
        value = 10;
        text = "10c";
        break;
    case 5:
        value = 5;
        text = "5c";
        break;
    default:
        value = -1;
        text = "ERROR";
        break;
    }
}
const int NUM_COIN_TYPE = 6;
int main()
{
    string again;
    do
    {
        int cost_of_item;
        int amount_paid;
        int change_value;
        int coin_value;
        string coin_text;
        cost_of_item = read_integer("Cost of item in cents: ");
        amount_paid = read_integer("Payment in cents: ");
        change_value = amount_paid - cost_of_item;
        if (change_value >= 0)
        {
            write_line("chang to give " + to_string(change_value));
            int i = 0;
            while (i < NUM_COIN_TYPE)
            {
                get_coin(i, coin_value, coin_text);
                change_value = calculate_and_output_change(change_value, coin_value, coin_text);
                i++;
            }
        }
        else
        {
            write_line("Not enough money was paid.");
        }
        write_line();
        again = read_string("Run again? Y/n: ");
    } while (again != "N" && again != "n");
}