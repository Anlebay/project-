#include "splashkit.h"
#include "utilities.h"
#include "splashkit-arrays.h"

class Bank_account
{
    double balance;
public:
    string name;

    Bank_account(string init_name, double inti_balance)
    {
        init_name = name;
        inti_balance = balance;
    }
    
    Bank_account()
    {
        name = "Default value";
        balance = 0;
    }

    double deposit()
    {
        int cash = read_integer("Enter the amount of your cash: ");
        int coin = read_integer("Enter the amount of your coins: ");

        balance = (double) cash + coin/100.0;
        return balance;
    }

    double withdraw()
    {
        double money;
        money = read_double("Enter the amount of cash to withdraw: ");

        balance -= money;
        return balance;
    }
    void print()
    {
        write_line(name + ": $"+ to_string(balance));
    }
       
};