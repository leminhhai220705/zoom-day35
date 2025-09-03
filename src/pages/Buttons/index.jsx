import PropTypes from "prop-types";
import clsx from "clsx";
import styles from "./buttons.module.css";

const ButtonComponent = (props) => {
  const {
    children,
    href,
    primary = false,
    bordered = false,
    rounded = false,
    // small = false,
    // medium = false,
    // large = false,
    size,
    disable = false,
    className,
    loading = false,
    onClick = () => {},
    target,
    ...rest
    // test = true
  } = props;

  const Component = href ? "a" : "button";
  const getResClass = () => {
    if (!className) return;
    const restClass = className
      .split(" ")
      .map((cls) => {
        return styles[cls];
      })
      .join(" ");
    return restClass;
  };

  console.log(styles);

  const defaultClass = clsx(
    {
      [styles.primary]: primary,
      [styles.bordered]: bordered,
      [styles.rounded]: rounded,
      [styles[size]]: true,
      [styles.disable]: disable,
    },
    getResClass(),
  );

  return loading ? (
    <div>
      <img
        className="max-w-[200px] h-20 cursor-pointer"
        src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif"
        alt="loading"
      />
    </div>
  ) : (
    <Component
      target={target}
      onClick={disable ? () => {} : onClick}
      href={href}
      className={`${styles.btn} ${defaultClass}`}
      {...rest}
    >
      {children}
    </Component>
  );
};

const Buttons = () => {
  return (
    <div className="min-h-28">
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">1. Basic Button</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent>Basic</ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">2. Primary Button</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent primary>Primary</ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">3. Link Button</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent href="https://google.com" target="_blank">
            Link Button
          </ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">5. Button với Size</div>
        <div className="flex-1 border-l-2 flex gap-1.5 items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent size="small">Small</ButtonComponent>
          <ButtonComponent size="medium">Medium</ButtonComponent>
          <ButtonComponent size="large">Large</ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">6. Button với Variants</div>
        <div className="flex-1 border-l-2 flex gap-1.5 items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent bordered>Bordered</ButtonComponent>
          <ButtonComponent rounded>Rounded</ButtonComponent>
          <ButtonComponent primary rounded>
            Both
          </ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">7. Button với onClick</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent onClick={() => alert("Clicked!")}>Click Alert</ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">8. Disabled Button</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent disable onClick={() => alert("Should not show")}>
            Disabled
          </ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">9. Loading Button</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent loading onClick={() => console.log("Should not log")}>
            Loading
          </ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">10. Custom className</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent className="my-custom-class" primary>
            Custom Styled
          </ButtonComponent>
        </div>
      </div>
      <div className="flex border-t-2 border-b-2">
        <div className="flex-[0.5]  min-h-20 border-l-2 flex items-center px-2.5">11. Button với Icon</div>
        <div className="flex-1 border-l-2 flex items-center px-2.5 border-r-2 min-h-20">
          <ButtonComponent primary>
            <span>📧</span> Send Email
          </ButtonComponent>
        </div>
      </div>
    </div>
  );
};

export default Buttons;
