(module
 (func (export "tube") (param $x f64) (result f64)
  ;; asymmetric drive, then soft limiting
  (local.set $x (f64.mul (local.get $x)
    (select (f64.const 1.14) (f64.const 1)
      (f64.gt (local.get $x) (f64.const 0)))))
  (f64.div (local.get $x)
    (f64.sqrt (f64.add (f64.const 1) (f64.mul (local.get $x) (local.get $x)))))))
