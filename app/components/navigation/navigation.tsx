import { Link, useLocation } from "react-router";
import { TrendingUp, BarChart3, Wallet, Code, LogIn } from "lucide-react";
import { Button } from "~/components/ui/button/button";
import classNames from "classnames";
import styles from "./navigation.module.css";

export function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          <div className={styles.logo}>🍩</div>
          <span>CryptoDonut Lab</span>
        </Link>

        <nav className={styles.nav}>
          <Link to="/" className={classNames(styles.navLink, isActive("/") && styles.active)}>
            <TrendingUp className={styles.navIcon} />
            Home
          </Link>
          <Link to="/explore" className={classNames(styles.navLink, isActive("/explore") && styles.active)}>
            <BarChart3 className={styles.navIcon} />
            Explore
          </Link>
          <Link to="/portfolio" className={classNames(styles.navLink, isActive("/portfolio") && styles.active)}>
            <Wallet className={styles.navIcon} />
            Portfolio
          </Link>
          <Link to="/sandbox" className={classNames(styles.navLink, isActive("/sandbox") && styles.active)}>
            <Code className={styles.navIcon} />
            Sandbox
          </Link>
        </nav>

        <div className={styles.actions}>
          <Link to="/auth">
            <Button variant="outline" size="sm">
              <LogIn className={styles.navIcon} />
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
