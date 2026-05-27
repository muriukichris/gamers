from typing import Dict, List, Tuple


def implied_probability_from_odds(odds: List[float]) -> float:
    return sum(1.0 / odd for odd in odds)


def calculate_arbitrage(odds: List[float], total_stake: float = 100.0) -> Dict[str, float]:
    implied_probability = implied_probability_from_odds(odds)
    arbitrage_percentage = implied_probability * 100
    if implied_probability >= 1:
        return {
            "implied_probability": implied_probability,
            "arbitrage_percentage": arbitrage_percentage,
            "guaranteed_profit": 0.0,
            "roi": 0.0,
            "net_profit": 0.0,
            "stake_distribution": {},
        }

    stake_distribution = _calculate_stakes(odds, total_stake)
    guaranteed_return = min(stake * odd for stake, odd in zip(stake_distribution.values(), odds))
    net_profit = guaranteed_return - total_stake
    roi = net_profit / total_stake if total_stake else 0.0

    return {
        "implied_probability": implied_probability,
        "arbitrage_percentage": arbitrage_percentage,
        "guaranteed_profit": guaranteed_return,
        "roi": roi,
        "net_profit": net_profit,
        "stake_distribution": stake_distribution,
    }


def _calculate_stakes(odds: List[float], total_stake: float) -> Dict[str, float]:
    inverse_values = [1.0 / odd for odd in odds]
    total_inverse = sum(inverse_values)
    return {
        f"selection_{index + 1}": round((inverse / total_inverse) * total_stake, 2)
        for index, inverse in enumerate(inverse_values)
    }


def find_two_way_arbitrage(bookmaker_odds: Dict[str, float]) -> Tuple[bool, Dict[str, float]]:
    odds = list(bookmaker_odds.values())
    result = calculate_arbitrage(odds)
    return result["implied_probability"] < 1, result
